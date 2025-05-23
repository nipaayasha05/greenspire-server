require("dotenv").config();
const express = require("express");
const cors = require("cors");

const { MongoClient, ServerApiVersion, ObjectId } = require("mongodb");

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

const uri = `mongodb+srv://${process.env.GARDENING_DB_USER}:${process.env.GARDENING_DB_PASS}@cluster0.sgjw94w.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

async function run() {
  try {
    // Connect the client to the server	(optional starting in v4.7)
    await client.connect();
    // // Send a ping to confirm a successful connection
    // await client.db("admin").command({ ping: 1 });
    // console.log(
    //   "Pinged your deployment. You successfully connected to MongoDB!"
    // );
    const gardensCollection = client.db("gardenDB").collection("gardeners");
    const tipsCollection = client.db("gardenDB").collection("usersTips");
    // const gardenCollection = client.db("gardenDB").collection("gardener6");

    app.get("/gardeners", async (req, res) => {
      const result = await gardensCollection.find().toArray();
      res.send(result);
    });
    app.get("/gardener6", async (req, res) => {
      const result = await gardensCollection
        .find({ status: "Active" })
        .limit(6)
        .toArray();

      res.send(result);
    });

    app.get("/usersTips6", async (req, res) => {
      const { likes } = req.params;
      const result = await tipsCollection
        .find()
        .sort({ likes: -1 })
        .limit(6)
        .toArray();
      res.send(result);
    });

    app.get("/usersTips", async (req, res) => {
      const result = await tipsCollection.find().toArray();
      res.send(result);
    });

    app.get("/usersTips/:id", async (req, res) => {
      const id = req.params.id;
      const query = { _id: new ObjectId(id) };
      const result = await tipsCollection.findOne(query);
      res.send(result);
    });

    app.post("/usersTips", async (req, res) => {
      const shareTip = req.body;
      console.log(shareTip);
      const result = await tipsCollection.insertOne(shareTip);
      res.send(result);
    });

    app.put("/usersTips/:id", async (req, res) => {
      const id = req.params.id;
      const filter = { _id: new ObjectId(id) };
      const updatedTip = req.body;
      const updatedDoc = {
        $set: updatedTip,
      };
      const result = await tipsCollection.updateOne(filter, updatedDoc);
      res.send(result);
    });

    app.put("/usersTips/:id", async (req, res) => {
      const id = req.params.id;
      const filter = { _id: new ObjectId(id) };
      const updatedDoc = {
        $set: {
          likes: count + 1,
        },
      };
      const result = await tipsCollection.updateOne(filter, updatedDoc);
      res.send(result);
    });

    app.delete("/usersTips/:id", async (req, res) => {
      const id = req.params.id;
      const query = { _id: new ObjectId(id) };
      const result = await tipsCollection.deleteOne(query);
      res.send(result);
    });

    app.get("/usersTips/email/:email", async (req, res) => {
      const { email } = req.params;

      const result = await tipsCollection.find({ email }).toArray();
      res.send(result);
    });

    //
  } finally {
    // Ensures that the client will close when you finish/error
    // await client.close();
  }
}
run().catch(console.dir);

app.get("/", (req, res) => {
  res.send("gardeners server");
});

app.listen(port, () => {
  console.log(`gardeners server is running on port ${port}`);
});
